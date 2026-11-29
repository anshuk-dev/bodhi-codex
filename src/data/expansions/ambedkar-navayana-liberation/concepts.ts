import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Iyothee Thass (C. Ayodhya Dasa Pandithar), Oru Paisa Tamilan / Tamilan (1907–1914) & Indirar Desa Charitram',
  'P. Lakshmi Narasu, The Essence of Buddhism (1907; 3rd ed. 1948 with Preface by B. R. Ambedkar)',
  'P. Lakshmi Narasu, A Study of Caste (1922)',
  'Dharmananda Damodar Kosambi, Bhagavān Buddha (Marathi, 1940; English trans. Meera Kosambi, 2010)',
  'B. R. Ambedkar, Castes in India: Their Mechanism, Genesis and Development (1916 / Indian Antiquary 1917)',
  'B. R. Ambedkar, States and Minorities: What Are Their Rights and How to Secure Them in the Constitution of Free India (1947)',
  'B. R. Ambedkar, The Untouchables: Who Were They and Why They Became Untouchables? (1948)',
  'B. R. Ambedkar, Riddles in Hinduism (MS c. 1954–1955; BAWS Vol. 4, 1987)',
  'Eleanor Zelliot, From Untouchable to Dalit: Essays on the Ambedkar Movement (1992)',
  'Valerian Rodrigues (ed.), The Essential Writings of B. R. Ambedkar (2002); Aakash Singh Rathore & Ajay Verma (eds.), The Buddha and His Dhamma: A Critical Edition (2011)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'south-asian-dalit-antecedents',
    name: 'South Asian Dalit-Buddhist Antecedents',
    summary:
      'Traces the pre-1956 South Asian anti-caste Buddhist revival led by Iyothee Thass (Sakya Buddhist Society, Madras 1898), P. Lakshmi Narasu (The Essence of Buddhism), Dharmananda Kosambi, Bodhanand Mahasthavir, and Rahul Sankrityayan.',
    coreTension:
      'Reclaiming subaltern rationalist and anti-caste Buddhism as an indigenous emancipatory heritage rather than an elitist colonial Orientalist discovery or monastic nostalgia.',
    whyOftenOverlooked:
      'Mainstream histories either treat the 1956 Nagpur conversion as a sudden political rupture created ex nihilo by Ambedkar or focus exclusively on upper-caste and Sri Lankan Buddhist modernism, erasing Tamil Paraiyar and North Indian Dalit pioneers.',
  },
  {
    id: 'critique-of-chaturvarnya',
    name: 'Ambedkar’s Critique of Vedic Chaturvarnya',
    summary:
      'Examines Ambedkar’s structural sociology and textual critique of caste—from Castes in India (1916) and the 1927 Manusmṛti burning to Annihilation of Caste (1936), Philosophy of Hinduism, Who Were the Shudras? (1946), and Riddles in Hinduism.',
    coreTension:
      'Why caste is not an innocent division of labour but a sacredly sanctioned "division of labourers" grounded in endogamy and graded inequality—requiring the repudiation of Śāstric authority before genuine democracy can exist.',
    whyOftenOverlooked:
      'Commentators frequently flatten Ambedkar into a social reformer who opposed only "untouchability" rather than the entire epistemological and scriptural architecture of Chaturvarnya.',
  },
  {
    id: 'nagpur-conversion-22-vows',
    name: 'The 1956 Nagpur Conversion & 22 Vows',
    summary:
      'Studies the twenty-one-year arc from the 1935 Yeola declaration ("I will not die a Hindu") to October 14, 1956 at Deekshabhoomi, Nagpur, where U Chandramani Mahasthavir initiated Ambedkar, who then administered the 22 Vows (Bāīs Pratijñā) to nearly half a million people.',
    coreTension:
      'Balancing continuity with classical Tiśaraṇa and Pañcaśīla against an explicit, militant ritual rupture with Brahmanical deities, ancestral rites, and fatalistic hierarchy.',
    whyOftenOverlooked:
      'Secular commentators dismiss the Nagpur conversion as mere electoral symbolism, while traditionalist Buddhists ignore the philosophical precision of the 22 Vows as an instrument of psychological decolonization.',
  },
  {
    id: 'buddha-and-his-dhamma',
    name: 'The Buddha and His Dhamma Reconstruction',
    summary:
      'Unpacks the hermeneutic architecture of Ambedkar’s posthumous magnum opus (1957), centered on his Four Critical Problems: the Śākya–Koliya renunciation narrative, socialized Four Noble Truths, non-fatalistic karma/rebirth, and the socially engaged bhikkhu.',
    coreTension:
      'Distinguishing later Brahmanical or monastic interpolations within the Pāli canon from an ethically coherent, historically plausible, and socially emancipatory Buddhavacana.',
    whyOftenOverlooked:
      'Philologists often dismiss Ambedkar’s textual edits as unscholarly departures from orthodox Theravāda, missing his explicit, principled hermeneutic criteria stated in the Introduction.',
  },
  {
    id: 'dhamma-prajna-karuna-ethics',
    name: 'Dhamma vs. Religion / Prajñā–Karuṇā Ethics',
    summary:
      'Analyzes Book III of The Buddha and His Dhamma: the categorical distinction between Religion (God, soul, ritual, blind belief) and Dhamma/Saddhamma (righteousness between human beings anchored in Prajñā, Karuṇā, Maitrī, and Śīla).',
    coreTension:
      'How a non-theistic, anti-supernatural moral law without a divine lawgiver or immortal soul can generate binding civic fraternity and universal solidarity.',
    whyOftenOverlooked:
      'Readers equate Ambedkar’s rejection of theism and miracles with arid Western secularism, overlooking his insistence that Dhamma is indispensable for moral society and affective Maitrī.',
  },
  {
    id: 'buddha-or-karl-marx',
    name: 'Buddha or Karl Marx Political Philosophy',
    summary:
      'Explores Ambedkar’s 1956 comparative political treatise alongside States and Minorities (1947) and his Constituent Assembly warnings on Constitutional Morality: shared critique of private exploitation versus divergent methods of transformation.',
    coreTension:
      'Can structural economic exploitation be abolished without violent revolution and proletarian dictatorship—through democratic constitutionalism, Saṅgha-inspired renunciation of greed, and moral persuasion?',
    whyOftenOverlooked:
      'Cold War binaries forced thinkers to choose between liberal capitalism and Soviet Marxism, obscuring Ambedkar’s distinct "Buddhist-Constitutional Socialism" that grounds Fraternity in Maitrī.',
  },
  {
    id: 'contemporary-navayana-debate',
    name: 'Contemporary Navayāna & Constitutional Maitrī Debate',
    summary:
      'Surveys post-1956 debates over Navayāna identity, traditionalist Theravāda critiques of Ambedkar’s karma/rebirth hermeneutics, and contemporary scholarship (Zelliot, Rodrigues, Gokhale, Tartakov, Omvedt, Rathore) on Dalit-Buddhist art, liturgy, and constitutional fraternity.',
    coreTension:
      'Is Navayāna a legitimate fourth Yāna (alongside Hīnayāna, Mahāyāna, and Vajrayāna) continuous with Buddhist history, or a modern socio-political humanism wearing Buddhist robes?',
    whyOftenOverlooked:
      'Western academic Buddhist Studies long marginalized Dalit Buddhism as a sociological curiosity rather than a major philosophical movement within global Buddhist modernism.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Chaturvarnya',
    transliteration: 'चातुर्वर्ण्य (Cāturvarṇya)',
    tradition: 'Brahmanical Dharmaśāstra / Ambedkarite Critique',
    meaning: 'The fourfold varṇa hierarchy (Brāhmaṇa, Kṣatriya, Vaiśya, Śūdra) rooted in Puruṣasūkta (RV 10.90) and defended by Gandhi/orthodoxy as functional division, which Ambedkar exposes as birth-bound graded inequality.',
    source: 'Annihilation of Caste (1936), §§17–19; Manusmṛti 1.31',
    contrastTerm: 'Saddhamma (barrier-free moral community)',
    teachingCue: 'Show that even if reimagined "by worth," Chaturvarnya retains four rigid compartments with no mechanism to demote an unworthy Brahmin.',
  },
  {
    term: 'Bāīs Pratijñā (22 Vows)',
    transliteration: 'बावीस प्रतिज्ञा (Bāvīs Pratijñā)',
    tradition: 'Navayāna / Nagpur 1956',
    meaning: 'The twenty-two solemn pledges administered by Ambedkar on October 14, 1956 at Nagpur—combining explicit rejection of Hindu deities and caste rites (1–8) with affirmation of equality, Pañcaśīla, and Saddhamma (9–22).',
    source: 'Nagpur Deekshabhoomi Conversion Ceremony, Oct 14, 1956',
    contrastTerm: 'Mere formal Tiśaraṇa without socio-ritual rupture',
    teachingCue: 'Without vows 1–8, converts risk re-absorption into Hindu caste-pantheon syncretism; vows 9–22 build positive Buddhist civic ethics.',
  },
  {
    term: 'Endogamy',
    transliteration: 'सजातीय विवाह (Endogamy)',
    tradition: 'Ambedkarite Historical Sociology',
    meaning: 'Marriage restricted strictly within one’s birth-group; identified by Ambedkar in 1916 as the "essence of caste" and the mechanism that converts fluid classes into closed castes.',
    source: 'Castes in India (1916/1917), BAWS Vol. 1',
    contrastTerm: 'Exogamy (primitive clan-marriage rule)',
    teachingCue: 'Ambedkar’s punchline: "Superimposition of endogamy on exogamy means the creation of caste."',
  },
  {
    term: 'Division of Labourers',
    transliteration: 'श्रमिकांचे विभाजन (Śramikāñce Vibhājana)',
    tradition: 'Ambedkarite Critique of Caste',
    meaning: 'Ambedkar’s diagnostic inversion of the apologetic claim that caste is merely a "division of labour": caste partitions human beings into watertight hereditary ranks, fixing occupation by birth rather than aptitude.',
    source: 'Annihilation of Caste (1936), §4',
    contrastTerm: 'Division of labour (flexible technical specialization)',
    teachingCue: 'Division of labour sorts tasks; division of labourers cages people and stigmatizes the worker.',
  },
  {
    term: 'Social Endosmosis',
    transliteration: 'सामाजिक अभिसरण (Social Endosmosis)',
    tradition: 'Deweyan–Ambedkarite Political Philosophy',
    meaning: 'Free, unimpeded circulation of ideas, sympathies, marriages, and shared experiences across all segments of society—destroyed by caste isolation and restored by Fraternity/Maitrī.',
    source: 'Annihilation of Caste (1936), §14 (adapting John Dewey, Democracy and Education)',
    contrastTerm: 'Watertight caste compartmentalization',
    teachingCue: 'Caste turns society into an aggregate of walled silos; endosmosis is the civic oxygen of democracy.',
  },
  {
    term: 'Broken Men',
    transliteration: 'भग्न समूह (Broken Men / Dalits)',
    tradition: 'Ambedkarite Historiography',
    meaning: 'Defeated remnants of scattered tribes who settled on village outskirts in ancient India as watchmen, later stigmatized as "untouchables" around 400 CE due to Brahmanical hostility to Buddhism and beef-eating.',
    source: 'The Untouchables: Who Were They and Why They Became Untouchables? (1948)',
    contrastTerm: 'Racial/occupational impurity theories of untouchability',
    teachingCue: 'Ambedkar argues untouchability is historical and politico-religious (anti-Buddhist + dietary politics), NOT racial or eternal.',
  },
  {
    term: 'Prabuddha Bhārata',
    transliteration: 'प्रबुद्ध भारत (Awakened India)',
    tradition: 'Ambedkarite Print & Political Culture',
    meaning: 'Literally "Enlightened/Awakened India"—the title Ambedkar gave in 1956 to his Marathi newspaper (renaming Janata) to signify the transition from mere political protest to an awakened Buddhist civilization.',
    source: 'Prabuddha Bhārata (February 1956 renaming of Janata)',
    contrastTerm: 'Sanātana / Varṇāśrama India',
    teachingCue: 'Watch the trajectory of Ambedkar’s newspapers: Mooknayak (1920) → Bahishkrit Bharat (1927) → Janata (1930) → Prabuddha Bharata (1956).',
  },
  {
    term: 'Pūrva Bauddha',
    transliteration: 'பூர்வ பௌத்தர் / पूर्व बौद्ध (Original Buddhists)',
    tradition: 'Tamil Sakya Buddhist Movement (Iyothee Thass)',
    meaning: 'Iyothee Thass’s historical thesis that Tamil Paraiyars and Panchamars were the indigenous, pre-Brahmanical Buddhists of South India who were degraded into "untouchables" for resisting Vedic priestcraft.',
    source: 'Iyothee Thass, Oru Paisa Tamilan (1907–1914)',
    contrastTerm: 'Colonial missionary framing of "depressed classes" as passive Hindus',
    teachingCue: 'For Iyothee Thass, embracing Buddhism was "return" (re-awakening), not foreign "conversion."',
  },
  {
    term: 'Religion of Rules vs. Religion of Principles',
    transliteration: 'नियमांचा धर्म विरुद्ध तत्त्वांचा धर्म',
    tradition: 'Ambedkar’s Philosophy of Religion',
    meaning: 'Ambedkar’s distinction between mechanical ritual/command codes (Rules—like Hindu Smṛti law, which kill moral responsibility) and ethical maxims requiring reflective judgment (Principles—like Dhamma).',
    source: 'Annihilation of Caste (1936), §22; Philosophy of Hinduism (BAWS Vol. 3)',
    contrastTerm: 'Law as rigid injunction vs. Dhamma as living righteousness',
    teachingCue: 'Rules tell you what to do blindly; Principles tell you how to judge responsibly in freedom.',
  },
  {
    term: 'Adharma (Miracle & Superstition)',
    transliteration: 'अधर्म (Adharma / Not-Dhamma)',
    tradition: 'The Buddha and His Dhamma (Book III)',
    meaning: 'Ambedkar’s technical category for beliefs falsely attached to religion—belief in God (Īśvara), an immortal soul (ātman), infallible scripture, sacrifices, and supernatural miracles—which obstruct Prajñā.',
    source: 'The Buddha and His Dhamma, Book III, Part III ("What is Adhamma")',
    contrastTerm: 'Saddhamma (rational moral law)',
    teachingCue: 'Unlike orthodox texts that merely call error "micchā-diṭṭhi," Ambedkar groups theism and miracle-mongering squarely as Adharma.',
  },
  {
    term: 'Maitrī (Universal Fellowship)',
    transliteration: 'मैत्री / मेत्ता (Maitrī / Mettā)',
    tradition: 'Navayāna Ethics & Constitutional Philosophy',
    meaning: 'Active, universal friendliness and solidarity toward all living beings—even opponents—which Ambedkar pairs with Karuṇā and treats as the Buddhist foundation for civic "Fraternity."',
    source: 'The Buddha and His Dhamma, Book III, Part IV; 1954 AIR Broadcast',
    contrastTerm: 'Karuṇā (compassion strictly toward the suffering)',
    teachingCue: 'Ambedkar distinguishes Karuṇā (love for suffering beings) from Maitrī (fellowship with all beings, friend and foe alike).',
  },
  {
    term: 'Śākya–Koliya Rohiṇī Dispute',
    transliteration: 'रोहिणी नदी जलविवाद',
    tradition: 'Dharmananda Kosambi / Ambedkar’s Renunciation Account',
    meaning: 'The water-sharing conflict over the Rohiṇī River between the Śākyas and Koliyas; adopted by Ambedkar from Kosambi (and Pāli Jātaka commentaries) as the real historical catalyst for Siddhārtha’s renunciation.',
    source: 'The Buddha and His Dhamma, Book I, Parts II–III; Kosambi, Bhagavān Buddha',
    contrastTerm: 'Traditional "Four Sights" legend (aged, sick, dead man, monk)',
    teachingCue: 'Siddhārtha left home as a political peacemaker refusing war, not as an insulated prince shocked to discover aging at age 29.',
  },
  {
    term: 'Bahujanahitāya Bahujanasukhāya',
    transliteration: 'बहुजनहिताय बहुजनसुखाय',
    tradition: 'Pāli Vinaya / Ambedkar’s Bhikkhu Ideal',
    meaning: '"For the welfare of the many, for the happiness of the many"—the Buddha’s charge to his first sixty arahants (Vinaya Mahāvagga), cited by Ambedkar to define the bhikkhu as a social servant.',
    source: 'Mahāvagga 1.11; The Buddha and His Dhamma, Introduction & Book V',
    contrastTerm: 'Solitary asceticism indifferent to social suffering',
    teachingCue: 'Ambedkar turns a canonical missionary injunction into a manifesto against monastic quietism.',
  },
  {
    term: 'Constitutional Morality',
    transliteration: 'संवैधानिक नैतिकता (Constitutional Morality)',
    tradition: 'Ambedkar’s Constitutionalism (via George Grote)',
    meaning: 'Paramount reverence for constitutional forms, due process, dissent within legal bounds, and self-restraint by majorities—the civic habitat required for social democracy to survive.',
    source: 'Constituent Assembly Debates, Vol. VII (Nov 4, 1948)',
    contrastTerm: 'Bhakti / hero-worship in politics ("grammar of anarchy")',
    teachingCue: 'Constitutional morality is not natural soil in a caste society; it must be cultivated like Dhamma.',
  },
  {
    term: 'State Socialism',
    transliteration: 'राज्य समाजवाद (State Socialism)',
    tradition: 'Ambedkarite Political Economy',
    meaning: 'Ambedkar’s 1947 constitutional proposal placing key industries, banking/insurance, and collectivized agriculture under state ownership directly within Fundamental Rights—protecting economic equality from parliamentary majorities.',
    source: 'States and Minorities (1947), Article II, Section II, Clause 4',
    contrastTerm: 'Dictatorship of the proletariat (Marxist extra-constitutional coercion)',
    teachingCue: 'Achieve socialist economic equality through constitutional law rather than violent revolution.',
  },
  {
    term: 'Bhakti in Politics (Hero-Worship)',
    transliteration: 'राजकारणातील भक्ती (Hero-Worship)',
    tradition: 'Ambedkar’s Political Warnings',
    meaning: 'Blind devotional surrender to charismatic political leaders—condemned by Ambedkar in his Nov 25, 1949 speech (quoting John Stuart Mill) as fatal to democracy and parallel to Brahmanical guru-worship.',
    source: 'Constituent Assembly Debates, Vol. XI (Nov 25, 1949)',
    contrastTerm: 'Attadīpa ("Be a lamp unto yourself" — Mahāparinibbāna Sutta)',
    teachingCue: 'In religion, bhakti may be solace; in politics, bhakti is the direct highway to dictatorship.',
  },
  {
    term: 'Riddles in Hinduism',
    transliteration: 'हिंदू धर्मातील कोडी (Riddles in Hinduism)',
    tradition: 'Ambedkar’s Rationalist Indology',
    meaning: 'Ambedkar’s 24-riddle critique exposing internal contradictions in Vedic creation myths, Trimūrti rivalry, Rāma–Kṛṣṇa ethics, and caste apologetics—paving the intellectual ground for the 1956 exit.',
    source: 'Riddles in Hinduism (c. 1954–1955; BAWS Vol. 4)',
    contrastTerm: 'Uncritical Purāṇic harmonization',
    teachingCue: 'Written for "the common man" to demystify sacred texts before taking the 22 Vows.',
  },
  {
    term: 'Upāsaka Agency (White-Robe Ideal)',
    transliteration: 'उपासक (Lay Disciple in White)',
    tradition: 'Navayāna / Deekshabhoomi Praxis',
    meaning: 'The elevation of householder lay Buddhists (wearing white at Nagpur) as primary bearers of Dhamma and ethical transformation, rather than passive donors feeding an elite monastic caste.',
    source: 'Nagpur Conversion Address (Oct 14–15, 1956); The Buddha and His Dhamma, Book V',
    contrastTerm: 'Clerical monopoly over liberation and ritual merit',
    teachingCue: 'Ambedkar famously remarked that a single enlightened, socially active bhikkhu or upāsaka is worth more than thousands of idle monks.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // Subfield 1: south-asian-dalit-antecedents (5)
  {
    id: 'iyothee-thass-sakya-buddhism',
    name: 'Iyothee Thass & the Sakya Buddhist Society',
    tier: 'Intermediate',
    subfield: 'south-asian-dalit-antecedents',
    definition:
      'In 1898 in Madras, Tamil Siddha physician and anti-caste pioneer Iyothee Thass (C. Ayodhya Dasa Pandithar, 1845–1914) founded the Sakya Buddhist Society (South Indian Buddhist Association) after receiving the Five Precepts in Colombo with Henry Steel Olcott’s facilitation, establishing an autonomous Dalit Buddhist movement nearly sixty years before Nagpur.',
    intuitiveAnalogy:
      'Like excavating a buried riverbed beneath a concrete highway: Iyothee Thass showed Tamil Paraiyars that Buddhism was not a foreign import from Burma or Ceylon, but their own erased ancestral heritage.',
    mechanism:
      'Through his Tamil weekly Oru Paisa Tamilan (1907), Sakya societies across Tamil Nadu, Kolar Gold Fields, and Burma, and alternative Buddhist marriage/funeral rituals, Iyothee Thass severed Dalit communities from Brahmanical priests while challenging the Indian National Congress’s "Hindu majority" census classification.',
    nuanceAndEdgeCases:
      'Unlike Olcott’s Theosophical universalism—which often accommodated Vedic–Upaniṣadic metaphysics—Iyothee Thass’s Buddhism was fiercely anti-Vedic, materialist-rationalist, and grounded in classical Tamil literary hermeneutics (such as reading Tirukkuṛaḷ as a Buddhist ethical treatise).',
    argueAndTeachPlaybook:
      'Refute the claim that Ambedkar "invented" Dalit Buddhism out of thin air in 1956 by tracing the Tamil Sakya lineage from 1898 and its diaspora branches in Kolar and Rangoon.',
    linkedConceptIds: ['purva-bauddha-historiography', 'lakshmi-narasu-essence', 'nagpur-deekshabhoomi-1956'],
    linkedSuiteIds: ['buddhist-modernism-reform', 'ambedkar-navayana-liberation'],
    primarySource: 'Iyothee Thass, Oru Paisa Tamilan / Tamilan (1907–1914); G. Aloysius, Religion as Emancipatory Identity (1998)',
    recallAnchor: 'Madras 1898: Sakya Buddhist Society before Nagpur 1956.',
  },
  {
    id: 'purva-bauddha-historiography',
    name: 'Pūrva Bauddha ("Original Buddhist") Historiography',
    tier: 'Advanced',
    subfield: 'south-asian-dalit-antecedents',
    definition:
      'Iyothee Thass’s radical historical thesis—developed in Indirar Desa Charitram and Oru Paisa Tamilan—that India’s "untouchables" (Paraiyars/Panchamars) were originally Pūrva Bauddhas ("ancient Buddhists") whose social degradation resulted from their refusal to submit to incoming Brahmanical priestly hegemony.',
    intuitiveAnalogy:
      'Comparable to an occupied republic whose citizens were stripped of citizenship precisely because they refused to swear loyalty to the usurper—making their "return" to Buddhism an act of restoration rather than conversion.',
    mechanism:
      'Iyothee Thass re-read Tamil etymologies (interpreting "Paraiyar" not as drum-beater outcaste but as herald/proclaimer of the Dhamma) and festivals (Deepavali, Pongal) as suppressed Buddhist commemorations overlaid by Purāṇic mythology.',
    nuanceAndEdgeCases:
      'While modern academic philology treats many of Iyothee Thass’s etymologies as creative polemical counter-mythology rather than strict linguistics, his structural insight—linking untouchability to anti-Buddhist Brahmanical backlash—directly anticipates Ambedkar’s 1948 "Broken Men" thesis.',
    argueAndTeachPlaybook:
      'Compare Iyothee Thass’s Pūrva Bauddha counter-history with Ambedkar’s The Untouchables (1948): both invert caste stigma into heroic resistance to Brahmanical hierarchy.',
    linkedConceptIds: ['iyothee-thass-sakya-buddhism', 'broken-men-untouchability'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'Iyothee Thass, Indirar Desa Charitram (serialized 1910–1912 in Tamilan)',
    recallAnchor: 'Paraiyar = Pūrva Bauddha: stigma born of resisting priestcraft.',
  },
  {
    id: 'lakshmi-narasu-essence',
    name: 'P. Lakshmi Narasu’s Rationalist & Anti-Caste Essence of Buddhism',
    tier: 'Intermediate',
    subfield: 'south-asian-dalit-antecedents',
    definition:
      'Madras physicist P. Lakshmi Narasu’s landmark 1907 work The Essence of Buddhism (and his 1922 A Study of Caste) articulated a scientifically compatible, anti-caste, non-theistic Buddhism that rejected soul-theories and Brahmanical hierarchy—directly shaping Ambedkar’s intellectual formation.',
    intuitiveAnalogy:
      'The crucial bridge-blueprint between laboratory science and the Pāli canon: Narasu stripped away supernatural accretion so a modern constitutional jurist could recognize the Buddha as a rationalist emancipator.',
    mechanism:
      'Narasu argued that Buddhism teaches moral law without a personal creator, rejects caste as contrary to human solidarity, treats women and all classes as equally capable of awakening, and grounds ethics in empirical suffering and compassion.',
    nuanceAndEdgeCases:
      'In his 1948 Preface to the third edition of The Essence of Buddhism, Ambedkar praised Narasu’s volume as "the best book on Buddhism that has appeared so far" while simultaneously working on his own more militant anti-caste text that would become The Buddha and His Dhamma.',
    argueAndTeachPlaybook:
      'Demonstrate the direct Madras-to-Bombay intellectual conduit: Iyothee Thass’s activist Sakya movement + Narasu’s philosophical synthesis gave Ambedkar both precedent and conceptual vocabulary.',
    linkedConceptIds: ['iyothee-thass-sakya-buddhism', 'dhamma-vs-religion', 'rejection-of-supernatural-adharma'],
    linkedSuiteIds: ['buddhist-modernism-reform', 'neuroscience-secular-ai-now'],
    primarySource: 'P. Lakshmi Narasu, The Essence of Buddhism (1907; 3rd ed. 1948 with Preface by B. R. Ambedkar)',
    recallAnchor: '1907/1948 Narasu Preface: "The best book on Buddhism so far."',
  },
  {
    id: 'kosambi-social-buddhism',
    name: 'Dharmananda Kosambi’s Social-Historical Buddha',
    tier: 'Advanced',
    subfield: 'south-asian-dalit-antecedents',
    definition:
      'Goan Pāli scholar Dharmananda Damodar Kosambi (1876–1947) pioneered a Marathi- and Hindi-language historical-materialist reading of early Buddhism in Bhagavān Buddha (1940), portraying Siddhārtha Gautama as a social reformer embedded in republican clan politics and anti-ritualist dissent.',
    intuitiveAnalogy:
      'Taking the Buddha down from a gilded shrine pedestal and placing him back in the dusty assembly hall (santhāgāra) of the Śākya republic during a water crisis.',
    mechanism:
      'Kosambi read the Pāli Vinaya and Jātaka commentarial strata to highlight the Buddha’s opposition to animal sacrifice, Brahmanical birth-pride, and inter-clan warfare—explicitly elevating the Śākya–Koliya Rohiṇī River conflict as a plausible historical reason for Siddhārtha’s departure from Kapilavastu.',
    nuanceAndEdgeCases:
      'Whereas Kosambi was a Gandhian-sympathetic nationalist who remained deeply respectful of classical Pāli monasticism, Ambedkar radicalized Kosambi’s Rohiṇī narrative into a full-scale critique of traditional monastic detachment and Brahmanical interpolations.',
    argueAndTeachPlaybook:
      'Trace the exact textual debt of The Buddha and His Dhamma Book I to Kosambi’s Bhagavān Buddha, while noting where Ambedkar intensifies Kosambi’s social reading into anti-caste revolution.',
    linkedConceptIds: ['rohini-water-renunciation', 'social-dukkha-hermeneutic'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'councils-and-canonization'],
    primarySource: 'Dharmananda Kosambi, Bhagavān Buddha (1940); Bauddha Saṅghācā Paricaya',
    recallAnchor: 'Kosambi (1940) gave Ambedkar the social-republican Siddhārtha.',
  },
  {
    id: 'bodhanand-kausalyayan-lineage',
    name: 'North Indian Dalit-Buddhist Pioneers (Bodhanand & Kausalyayan)',
    tier: 'Intermediate',
    subfield: 'south-asian-dalit-antecedents',
    definition:
      'North Indian monk-activists Bodhanand Mahasthavir (1874–1952, Lucknow) and Bhadant Anand Kausalyayan (1905–1988) forged an anti-caste Buddhist network across Uttar Pradesh and Punjab, connecting historical "original inhabitant" (Mūlnivāsī) identity with Pāli textual translation and Dalit mobilization.',
    intuitiveAnalogy:
      'If Madras was the southern pillar of pre-1956 Indian anti-caste Buddhism, Lucknow and the Hindi belt were its northern pillar—preparing the ground and translating the canon for millions.',
    mechanism:
      'Bodhanand founded the Bharatiya Bauddha Samiti (1916) in Lucknow, ordained Dalit seekers (including Chandrika Prasad Jigyasu’s circle), and mentored Ambedkar’s interlocutors; Kausalyayan later translated The Buddha and His Dhamma into Hindi and defended the 22 Vows within the Maha Bodhi orbit.',
    nuanceAndEdgeCases:
      'Kausalyayan and Rahul Sankrityayan also bridged Marxism and Buddhism in Hindi letters, anticipating several themes of Ambedkar’s 1956 Buddha or Karl Marx while navigating tensions with conservative Sinhalese–Indian Maha Bodhi leadership.',
    argueAndTeachPlaybook:
      'Use Bodhanand and Kausalyayan to show that pre-1956 Indian Buddhism was not exclusively elitist or colonial—North Indian monastic activists helped midwife Ambedkar’s movement.',
    linkedConceptIds: ['iyothee-thass-sakya-buddhism', 'nagpur-deekshabhoomi-1956'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'Bodhanand Mahasthavir, Mūl Bhāratvāsī aur Ārya (1930); Bhadant Anand Kausalyayan, Hindi trans. of The Buddha and His Dhamma',
    recallAnchor: 'Lucknow 1916 (Bodhanand) + Hindi translation (Kausalyayan).',
  },

  // Subfield 2: critique-of-chaturvarnya (5)
  {
    id: 'caste-as-enclosed-class',
    name: 'Caste as an "Enclosed Class" (Endogamy Mechanism)',
    tier: 'Basic',
    subfield: 'critique-of-chaturvarnya',
    definition:
      'In his 1916 Columbia University paper Castes in India, Ambedkar defined caste sociologically not by skin color or occupation, but as an "enclosed class" created when one class (the priestly Brahmin class) closed its doors through strict endogamy, triggering defensive imitation across other classes.',
    intuitiveAnalogy:
      'When the richest club in town locks its gates and allows marriage only among members’ children, every neighboring guild must lock its own gates to preserve status—turning a fluid city into concentric walled compounds.',
    mechanism:
      'To preserve exact numerical parity of marriageable men and women inside an endogamous caste, society invented three coercive institutions to dispose of "surplus women" and "surplus men": sati (widow burning), enforced ascetic widowhood, and early child marriage.',
    nuanceAndEdgeCases:
      'Ambedkar rejects purely racial (Risley) and purely occupational (Nesfield) theories of caste: India is racially mixed across castes, and occupational groups only became castes when "superimposition of endogamy on exogamy" froze social mobility.',
    argueAndTeachPlaybook:
      'Show how Ambedkar links caste directly to patriarchy in 1916: you cannot annihilate caste without dismantling endogamy and women’s subordination, which is why he later champions the Hindu Code Bill.',
    linkedConceptIds: ['graded-inequality', 'annihilation-of-caste'],
    linkedSuiteIds: ['pre-buddhist-matrix'],
    primarySource: 'B. R. Ambedkar, Castes in India: Their Mechanism, Genesis and Development (1916; Indian Antiquary 1917)',
    recallAnchor: 'Endogamy superimposed on exogamy = Caste (and patriarchal control of surplus women).',
  },
  {
    id: 'division-of-labourers',
    name: 'Division of Labour vs. Division of Labourers',
    tier: 'Basic',
    subfield: 'critique-of-chaturvarnya',
    definition:
      'In Annihilation of Caste (1936, §4), Ambedkar dismantles the standard defense of caste as an efficient economic "division of labour," proving it is instead a birth-based "division of labourers" arranged in a rigid hierarchy of mutual contempt.',
    intuitiveAnalogy:
      'A symphony orchestra divides labour (violinist, cellist, flutist) based on trained aptitude without declaring flutists subhuman; caste cages children into hereditary roles at birth regardless of talent or desire.',
    mechanism:
      'Because occupations are assigned by parentage before capacity appears—and permanently stigmatized as pure or polluting—caste destroys economic efficiency, prevents occupational readjustment during technological change, and breeds aversion to manual work.',
    nuanceAndEdgeCases:
      'Even Gandhi’s idealized defense of hereditary varṇa as peaceful vocational guild-preservation fails Ambedkar’s test: a division of labour requires free choice and dignity for every vocation, both of which varṇa forbids.',
    argueAndTeachPlaybook:
      'Whenever an interlocutor defends varṇa as "ancient social specialization," deploy Ambedkar’s exact two-part refutation: (1) it grades the *worker*, not just the *work*, and (2) heredity ignores individual capacity.',
    linkedConceptIds: ['graded-inequality', 'annihilation-of-caste', 'associated-living-endosmosis'],
    linkedSuiteIds: ['pre-buddhist-matrix'],
    primarySource: 'B. R. Ambedkar, Annihilation of Caste (1936), §§4–5',
    recallAnchor: 'Caste divides *labourers* into ranked cages, not *labour* by aptitude.',
  },
  {
    id: 'broken-men-untouchability',
    name: 'The "Broken Men" Theory of Untouchability',
    tier: 'Advanced',
    subfield: 'critique-of-chaturvarnya',
    definition:
      'In The Untouchables: Who Were They and Why They Became Untouchables? (1948), Ambedkar theorizes that untouchability emerged around 400 CE—not in the Ṛgveda—when defeated tribal remnants ("Broken Men") living outside settled villages refused to abandon beef-eating while Brahmins made cow-worship and anti-Buddhist polemics their supremacy strategy.',
    intuitiveAnalogy:
      'A geopolitical and religious Cold War inside ancient Indian villages: to outcompete Buddhist non-violence, Brahmins turned ultra-vegetarian and turned dietary difference plus anti-Buddhist stigma into permanent ritual untouchability.',
    mechanism:
      'Ambedkar distinguishes "impurity" (temporary pollution) from permanent "untouchability" (no touch, no entry, spatial segregation outside the village). Two historical triggers converged: (1) Brahmins’ hatred of Broken Men who clung to Buddhism, and (2) Broken Men’s continuing consumption of dead cattle (beef) after Gupta-era Brahmanism banned cow-slaughter.',
    nuanceAndEdgeCases:
      'Ambedkar stresses that ancient Vedic Brahmins themselves ate beef (citing Yājñavalkya in Śatapatha Brāhmaṇa and Rigvedic goghna/guest-slaughter); hence beef-eating became "polluting" only as a strategic Brahmanical counter-move against Buddhist ahiṃsā.',
    argueAndTeachPlaybook:
      'Use the Broken Men thesis to show why Ambedkar saw anti-caste struggle and Buddhist reclamation as historically intertwined: untouchability was forged in part as punishment for anti-Brahmanical/Buddhist allegiance.',
    linkedConceptIds: ['purva-bauddha-historiography', 'shudras-degraded-kshatriyas'],
    linkedSuiteIds: ['pre-buddhist-matrix', 'councils-and-canonization'],
    primarySource: 'B. R. Ambedkar, The Untouchables: Who Were They and Why They Became Untouchables? (1948)',
    recallAnchor: 'c. 400 CE convergence: Broken Men + anti-Buddhism + beef politics.',
  },
  {
    id: 'shudras-degraded-kshatriyas',
    name: 'Who Were the Shudras? (Degraded Aryan Kṣatriyas)',
    tier: 'Advanced',
    subfield: 'critique-of-chaturvarnya',
    definition:
      'In Who Were the Shudras? (1946), Ambedkar challenges the racial "Aryan vs. non-Aryan Dāsa" explanation of the fourth varṇa, arguing instead that Śūdras were originally an Aryan Kṣatriya clan (associated with King Sudās) degraded into the fourth tier when Brahmins denied them the upanayana (sacred thread) ritual.',
    intuitiveAnalogy:
      'Stripping a rival noble family of their citizenship papers (upanayana) after a civil war so they drop out of the twice-born (dvija) legal order altogether.',
    mechanism:
      'Ambedkar examines Vedic texts to show early Indo-Aryan society recognized only three varṇas (Brāhmaṇa, Kṣatriya, Vaiśya); the Puruṣasūkta’s fourfold schema was a late interpolation, and the violent conflicts between Brahmins (Vasiṣṭha/Paraśurāma) and Kṣatriya kings (Paijavana Sudās) resulted in Brahmins using ritual monopoly (upanayana denial) as a political weapon.',
    nuanceAndEdgeCases:
      'Ambedkar carefully distinguishes Śūdras (the fourth varṇa inside the Chaturvarnya structure, though degraded) from Ati-Śūdras / Untouchables (Avarṇas outside the fourfold varṇa frame), showing distinct historical trajectories.',
    argueAndTeachPlaybook:
      'Highlight Ambedkar’s methodological rigor: he dismantles colonial Aryan-invasion racialism as well as Brahmanical timelessness, treating varṇa texts as political records of class conflict.',
    linkedConceptIds: ['broken-men-untouchability', 'manusmriti-riddles-critique'],
    linkedSuiteIds: ['pre-buddhist-matrix'],
    primarySource: 'B. R. Ambedkar, Who Were the Shudras? How They Came to Be the Fourth Varna in the Indo-Aryan Society (1946)',
    recallAnchor: 'Denial of upanayana turned rival Kṣatriyas into the fourth varṇa.',
  },
  {
    id: 'manusmriti-riddles-critique',
    name: 'Manusmṛti Burning (1927) & Riddles in Hinduism',
    tier: 'Intermediate',
    subfield: 'critique-of-chaturvarnya',
    definition:
      'Spanning the public burning of the Manusmṛti at Mahad (December 25, 1927) to his late manuscript Riddles in Hinduism (c. 1954–55), Ambedkar waged a sustained philosophical and symbolic assault on the sacred scriptural authority underpinning Chaturvarnya.',
    intuitiveAnalogy:
      'You cannot cure a patient by applying salve to symptoms while leaving a poisoned constitution in force: burning the Manusmṛti declared the foundational charter of graded inequality morally null and void.',
    mechanism:
      'In Philosophy of Hinduism and Riddles in Hinduism, Ambedkar applies internal consistency tests and the twin standards of Justice and Utility to Vedic, Upaniṣadic, and Purāṇic scriptures—demonstrating that inequality, misogyny, and arbitrary penalties are not accidental abuses of Hinduism but its codified core.',
    nuanceAndEdgeCases:
      'Ambedkar insisted that simply praising "good" verses while ignoring Smṛti injunctions leaves the sacred canon intact in the popular psyche; therefore in Annihilation of Caste (§20) he called for "dynamiting" the authority of the Vedas and Śāstras altogether.',
    argueAndTeachPlaybook:
      'Connect Mahad 1927 (Manusmṛti burning) → Lahore 1936 (dynamite the Śāstras) → Nagpur 1956 (22 Vows): the arc is a coherent 30-year philosophical break with Śāstric authority.',
    linkedConceptIds: ['annihilation-of-caste', 'religion-of-rules-vs-principles', 'civic-anti-brahmanic-vows'],
    linkedSuiteIds: ['pre-buddhist-matrix'],
    primarySource: 'B. R. Ambedkar, Mahad Speech (Dec 25, 1927); Philosophy of Hinduism (BAWS Vol. 3); Riddles in Hinduism (BAWS Vol. 4)',
    recallAnchor: 'Dec 25, 1927 Mahad Manusmṛti burning → "Dynamite the Śāstras" (1936).',
  },

  // Subfield 3: nagpur-conversion-22-vows (5)
  {
    id: 'yeola-declaration-1935',
    name: 'The Yeola Declaration (1935): "I Will Not Die a Hindu"',
    tier: 'Basic',
    subfield: 'nagpur-conversion-22-vows',
    definition:
      'On October 13, 1935 at the Yeola Depressed Classes Conference (Nasik district), Ambedkar declared that while he had the misfortune to be born a Hindu, he solemnly vowed he would not die a Hindu—inaugurating a twenty-one-year philosophical and strategic search for an emancipatory religion.',
    intuitiveAnalogy:
      'Announcing departure from a burning building before carefully inspecting which new home offers genuine structural safety, equality, and dignity—rather than jumping blindly out a window.',
    mechanism:
      'Ambedkar rejected temple-entry satyagrahas as dead-ends that begged recognition inside a system predicated on Dalit inferiority; conversion (dharmāntara) was framed as both spiritual self-respect and political emancipation, evaluated sequentially across Sikhism, Christianity, Islam, and finally Buddhism.',
    nuanceAndEdgeCases:
      'Why did Ambedkar wait 21 years from Yeola (1935) to Nagpur (1956)? Not indecision, as critics alleged, but deliberate commitment to drafting India’s Constitution (1947–50), defending the Hindu Code Bill (1951), and studying Buddhism deeply enough to formulate a coherent modern canon.',
    argueAndTeachPlaybook:
      'Refute the caricature that 1956 was an impulsive late-life political stunt by tracing the unbroken 21-year deliberative arc from Yeola 1935 and Mukti Kon Pathe? (1936) to 1956.',
    linkedConceptIds: ['nagpur-deekshabhoomi-1956', 'twenty-two-vows'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'B. R. Ambedkar, Yeola Speech (Oct 13, 1935) & Mukti Kon Pathe? ("What Way Emancipation?", May 31, 1936)',
    recallAnchor: 'Oct 13, 1935 Yeola → 21 years of constitutional + Dhamma preparation → Oct 14, 1956 Nagpur.',
  },
  {
    id: 'chandramani-mahasthavir-initiation',
    name: 'U Chandramani Mahasthavir & Canonical Continuity at Nagpur',
    tier: 'Intermediate',
    subfield: 'nagpur-conversion-22-vows',
    definition:
      'On the morning of October 14, 1956 (Ashoka Vijayadashami) at Deekshabhoomi, Nagpur, the Burmese-born elder monk U Chandramani Mahasthavir (from Kushinagar, the senior-most bhikkhu in India) administered Tiśaraṇa and Pañcaśīla to Dr. B. R. Ambedkar and Dr. Savita Ambedkar, grounding Navayāna in unbroken monastic lineage.',
    intuitiveAnalogy:
      'Receiving a certified flame from the oldest hearth in Kushinagar (where the Buddha attained parinibbāna) before igniting a vast public torch of twenty-two new civic vows.',
    mechanism:
      'Ambedkar intentionally structured the Nagpur ceremony in two distinct ritual moments: first, he took canonical Refuge and Five Precepts from Chandramani Mahasthavir (legitimating his entry into the global Buddhist fold); second, he—as a newly initiated lay upāsaka—administered Refuge, Pañcaśīla, and the 22 Vows to 400,000–500,000 followers.',
    nuanceAndEdgeCases:
      'By having a Burmese Theravāda elder initiate him and then personally initiating the crowd rather than relying on monks to administer the 22 Vows, Ambedkar simultaneously honored historical Buddhist continuity and asserted lay egalitarian authority.',
    argueAndTeachPlaybook:
      'Use this two-stage structure at Nagpur to refute both extremes: Ambedkar did NOT break away from historical Buddhism, yet he did NOT surrender lay emancipatory agency to monastic gatekeeping.',
    linkedConceptIds: ['nagpur-deekshabhoomi-1956', 'twenty-two-vows', 'white-robe-lay-agency'],
    linkedSuiteIds: ['councils-and-canonization', 'buddhist-modernism-reform'],
    primarySource: 'Nagpur Conversion Speech (Oct 14–15, 1956), BAWS Vol. 17, Part 3',
    recallAnchor: 'Stage 1: Chandramani Mahasthavir → Ambedkar; Stage 2: Ambedkar → Half a million converts.',
  },
  {
    id: 'civic-anti-brahmanic-vows',
    name: 'The Philosophical Architecture of the 22 Vows (Negation + Affirmation)',
    tier: 'Advanced',
    subfield: 'nagpur-conversion-22-vows',
    definition:
      'The 22 Vows (Bāīs Pratijñā) follow a rigorous two-phase philosophical structure: Vows 1–8 execute a surgical ontological and ritual rupture from Brahmanical deities, avatāras, and priest-mediated death rites, while Vows 9–22 construct a positive ethical, civic, and Buddhist identity.',
    intuitiveAnalogy:
      'Before planting a new crop on caste-poisoned soil (Vows 9–22), a farmer must uproot every invasive weed and toxic root (Vows 1–8) so the old system cannot regrow disguised as "syncretism."',
    mechanism:
      'Vows 1–8 reject Brahmā, Viṣṇu, Maheśa, Rāma, Kṛṣṇa, Gaurī, Gaṇapati, Hindu worship, the belief that Buddha was an avatāra of Viṣṇu (Vow 5—countering Vaiṣṇava co-optation), śrāddha/piṇḍadāna, and any rite performed by Brahmin priests. Vows 9–22 affirm equality of all human beings, commitment to the Eightfold Path, Ten Pāramitās, universal compassion, Pañcaśīla, abandonment of intoxicants, and rebirth into a new life (navajanma) in Saddhamma.',
    nuanceAndEdgeCases:
      'Vow 5—explicitly repudiating the Purāṇic claim that Gautama Buddha was the ninth avatāra of Viṣṇu—is a masterstroke of anti-hegemonic hermeneutics: without Vow 5, Hinduism absorbs Buddhism as a merely subordinate sect.',
    argueAndTeachPlaybook:
      'When asked why the 22 Vows sound "negative" in Vows 1–8, cite Vow 5 (against Viṣṇu-avatāra co-optation) and Vow 8 (against Brahmin priestcraft) as essential boundary-maintenance against structural assimilation.',
    linkedConceptIds: ['twenty-two-vows', 'manusmriti-riddles-critique', 'saddhamma-criteria'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'B. R. Ambedkar, The 22 Vows (Nagpur, Oct 14, 1956), BAWS Vol. 17, Part 3',
    recallAnchor: 'Vows 1–8: Surgical exit (incl. Vow 5 vs. Viṣṇu-avatāra); Vows 9–22: Saddhamma & equality.',
  },
  {
    id: 'white-robe-lay-agency',
    name: 'White Robes & Lay Upāsaka Agency at Deekshabhoomi',
    tier: 'Intermediate',
    subfield: 'nagpur-conversion-22-vows',
    definition:
      'Ambedkar’s deliberate choice of white attire (rather than monastic ochre/kāṣāya) for himself and the Nagpur congregation symbolized ethical purity, self-transformation, and the primacy of socially engaged householders (upāsakas/upāsikās) as the vanguard of Navayāna.',
    intuitiveAnalogy:
      'Transforming citizens into active moral stewards dressed in civic white, rather than waiting for a professional monastic priesthood to dispense merit from afar.',
    mechanism:
      'In traditional South and Southeast Asian Buddhism, laypeople generate merit (puñña) mainly by feeding monks; at Nagpur, Ambedkar himself—dressed in a white dhoti/kurta (or white suit in other contexts)—administered dīkṣā to half a million people, demonstrating that lay moral resolve is sufficient to constitute a renewed Buddhist community.',
    nuanceAndEdgeCases:
      'Ambedkar did not abolish the bhikkhu sangha; rather, he insisted that monastics must justify their ochre robes through active social service and moral teaching rather than mere ritual parasitism.',
    argueAndTeachPlaybook:
      'Contrast the Deekshabhoomi "sea of white" with traditional monastic hierarchy to illuminate how Navayāna democratizes Buddhist spiritual authority.',
    linkedConceptIds: ['chandramani-mahasthavir-initiation', 'bhikkhu-as-social-servant', 'navayana-visual-iconography'],
    linkedSuiteIds: ['early-buddhist-praxis', 'buddhist-modernism-reform'],
    primarySource: 'Nagpur Conversion Photographs & Oct 15, 1956 Speech; Gary Tartakov, Navayāna Essays',
    recallAnchor: 'White robes at Deekshabhoomi = lay egalitarian moral agency.',
  },
  {
    id: 'prabuddha-bharat-vision',
    name: 'Prabuddha Bhārata (Civilizational Re-awakening)',
    tier: 'Intermediate',
    subfield: 'nagpur-conversion-22-vows',
    definition:
      'In February 1956, Ambedkar renamed his weekly newspaper Janata ("The People") to Prabuddha Bhārata ("Awakened/Enlightened India"), signaling that Dalit emancipation aimed not at narrow caste upliftment alone, but at re-making Indian civilization on Buddhist foundations.',
    intuitiveAnalogy:
      'Moving from defending a besieged village ("Mooknayak" / "Bahishkrit Bharat") to drafting the moral charter of an entire awakened republic ("Prabuddha Bhārata").',
    mechanism:
      'Through the Ashokan Dharma Chakra on the Indian national flag, the Lion Capital of Sarnath as the national emblem, and his famous October 15, 1956 speech ("We are making a supreme effort to bring about a fundamental change in the whole of India"), Ambedkar linked Dalit conversion to India’s deepest non-Vedic civilizational heritage.',
    nuanceAndEdgeCases:
      'Ambedkar’s vision of Prabuddha Bhārata is neither chauvinistic nationalism nor sectarian communalism; it frames "India’s ancient glory" specifically in Ashokan universalism, republican saṅghas, and anti-caste ethics.',
    argueAndTeachPlaybook:
      'Trace the four newspaper titles (Mooknayak 1920 → Bahishkrit Bharat 1927 → Janata 1930 → Prabuddha Bharata 1956) as an intellectual autobiography of Ambedkar’s expanding universalism.',
    linkedConceptIds: ['nagpur-deekshabhoomi-1956', 'constitutional-morality-fraternity'],
    linkedSuiteIds: ['councils-and-canonization'],
    primarySource: 'B. R. Ambedkar, Prabuddha Bhārata (Feb 1956); Nagpur Speech (Oct 15, 1956)',
    recallAnchor: 'Mooknayak → Bahishkrit → Janata → Prabuddha Bhārata (1956).',
  },

  // Subfield 4: buddha-and-his-dhamma (5)
  {
    id: 'rohini-water-renunciation',
    name: 'The Rohiṇī River Water Dispute (Rewriting the Renunciation)',
    tier: 'Intermediate',
    subfield: 'buddha-and-his-dhamma',
    definition:
      'To solve the First Critical Problem in The Buddha and His Dhamma, Ambedkar rejects the traditional "Four Sights" legend (aged man, sick man, corpse, ascetic) and presents Siddhārtha Gautama’s renunciation as a principled political sacrifice to avert war over the Rohiṇī River between the Śākyas and Koliyas.',
    intuitiveAnalogy:
      'Instead of an insulated prince having an existential panic attack upon seeing his first corpse at age 29, Siddhārtha is a conscientious objector choosing exile rather than shedding blood over water rights.',
    mechanism:
      'Drawing on Dharmananda Kosambi’s Bhagavān Buddha and commentarial traditions (such as Kunāla Jātaka / Dhammapada-aṭṭhakathā), Ambedkar depicts the Śākya assembly voting for war against the Koliyas; Siddhārtha stands alone opposing war, accepts exile/parivrājā as an alternative penalty to protect his clan from collective punishment, and leaves to investigate the deeper social roots of human conflict.',
    nuanceAndEdgeCases:
      'Notice the philosophical payoff: if renunciation begins as an anti-war response to *social conflict* (inter-clan greed over water), then the goal of awakening is naturally *resolving social dukkha*—not fleeing mortality in horror.',
    argueAndTeachPlaybook:
      'Show students that Ambedkar’s Problem #1 and Problem #2 are tightly coupled: replacing the "Four Sights" (private mortality shock) with the Rohiṇī dispute (social conflict) makes socialized Four Noble Truths inevitable.',
    linkedConceptIds: ['four-hermeneutic-problems', 'kosambi-social-buddhism', 'social-dukkha-hermeneutic'],
    linkedSuiteIds: ['buddhavacana-nikayas'],
    primarySource: 'The Buddha and His Dhamma, Introduction & Book I, Parts II–III',
    recallAnchor: 'Problem #1: Rohiṇī water anti-war exile replaces implausible Four Sights.',
  },
  {
    id: 'four-hermeneutic-problems',
    name: 'Ambedkar’s Four Critical Hermeneutic Problems',
    tier: 'Basic',
    subfield: 'buddha-and-his-dhamma',
    definition:
      'In the Introduction to The Buddha and His Dhamma, Ambedkar explicitly identifies four doctrinal knots in received Buddhist literature that make the Dhamma appear implausible, pessimistic, fatalistic, or socially indifferent—and announces his critical reconstruction around them.',
    intuitiveAnalogy:
      'Like a master constitutional editor auditing an ancient charter for four corrupting clauses: implausible origin myth, demoralizing pessimism, soul-contradicting fatalism, and monastic escapism.',
    mechanism:
      'The Four Problems are: (1) Why did Siddhārtha take parivrājā? (Rohiṇī anti-war choice vs. Four Sights); (2) Do the Four Noble Truths preach paralyzing pessimism? (structural social dukkha & taṇhā vs. fatalism); (3) How can karma & rebirth cohere with anattā without justifying caste? (social-material continuity vs. soul transmigration); (4) What is the bhikkhu’s purpose? (social servant vs. solitary self-seeker).',
    nuanceAndEdgeCases:
      'Critics often miss that Ambedkar placed these Four Problems *upfront in the Introduction*—meaning his edits were transparent philosophical interventions, not covert misreadings of Pāli.',
    argueAndTeachPlaybook:
      'Memorize the Four Problems in order (Renunciation → Four Noble Truths → Karma/Rebirth → Bhikkhu Role) as the skeleton key to every editorial choice in The Buddha and His Dhamma.',
    linkedConceptIds: ['rohini-water-renunciation', 'social-dukkha-hermeneutic', 'demystified-karma-rebirth', 'bhikkhu-as-social-servant'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'councils-and-canonization'],
    primarySource: 'B. R. Ambedkar, The Buddha and His Dhamma (1957), Introduction',
    recallAnchor: '4 Problems: (1) Parivrājā, (2) Four Truths pessimism, (3) Karma/Rebirth vs. Anattā, (4) Bhikkhu ideal.',
  },
  {
    id: 'demystified-karma-rebirth',
    name: 'Demystified Karma & Non-Transmigratory Rebirth',
    tier: 'Expert',
    subfield: 'buddha-and-his-dhamma',
    definition:
      'To resolve Problem #3, Ambedkar severs kamma (moral causation) from Brahminical transmigration of an individual soul across lifetimes (punarjanma), arguing that past-life karma determinism contradicts anattā and was smuggled into Buddhism to rationalize caste inequality.',
    intuitiveAnalogy:
      'A river’s pollution affects downstream communities and ecosystems, NOT a secret immortal fish carrying guilt from a previous universe; moral deeds bear consequences in this life and in the shared social order.',
    mechanism:
      'In Book IV, Part II ("What is Kamma and What is Rebirth?"), Ambedkar distinguishes (a) the law of kamma as moral cause-and-effect acting within the present world and collective society, from (b) "rebirth" reinterpreted scientifically as the recombination of the four physical elements (mahābhūtas) after bodily dissolution—with no transmigrating personality carrying past-life caste demerits.',
    nuanceAndEdgeCases:
      'This is the sharpest philosophical rupture between Navayāna and traditional Theravāda/Mahāyāna orthodoxy (which affirm rebirth without an unchanging ātman via conditioned vijñāna-santāna). Ambedkar prioritizes sociological anti-fatalism and empirical naturalism over classical Abhidharma stream-theory.',
    argueAndTeachPlaybook:
      'In seminar debates, state both sides accurately: traditional Buddhists do NOT hold a Hindu soul theory of rebirth (they hold santāna continuity), yet Ambedkar rejected even stream-rebirth because in lived Indian society any past-life karma doctrine functions as an alibi for untouchability.',
    linkedConceptIds: ['four-hermeneutic-problems', 'naturalized-karma-gokhale', 'traditionalist-critique-vs-navayana'],
    linkedSuiteIds: ['early-buddhist-praxis', 'theravada-abhidhamma'],
    primarySource: 'The Buddha and His Dhamma, Book IV, Part II, Sections II–III',
    recallAnchor: 'Problem #3: Kamma = moral/social law here & now; Rebirth = element recombination, zero caste-fate.',
  },
  {
    id: 'bhikkhu-as-social-servant',
    name: 'The Bhikkhu as Social Servant vs. Perfect Ascetic',
    tier: 'Intermediate',
    subfield: 'buddha-and-his-dhamma',
    definition:
      'To solve Problem #4, Ambedkar redefines the monastic bhikkhu from a world-fleeing contemplative focused on personal nibbāna into an active moral exemplar and social servant (sevaka) dedicated to relieving worldly suffering.',
    intuitiveAnalogy:
      'Like a public health physician who takes vows of simplicity so they can serve plague-stricken neighborhoods—not a recluse who moves to a mountaintop to stay uninfected.',
    mechanism:
      'In Book V ("The Sangha") and his 1950 essay "Buddha and the Future of His Religion," Ambedkar contrasts the "perfect man" ideal (self-absorbed asceticism) with the "social servant" ideal grounded in the Vinaya’s bahujanahitāya injunction—arguing that a bhikkhu who refuses to fight caste and ignorance betrays the Buddha.',
    nuanceAndEdgeCases:
      'Ambedkar admired the Saṅgha’s voluntary renunciation of private property (discussed in Buddha or Karl Marx), so he did not reject monasticism per se—only parasitic, socially aloof monasticism.',
    argueAndTeachPlaybook:
      'Cite Ambedkar’s 1950 Maha Bodhi essay alongside Book V: his critique of indolent bhikkhus prefigured and inspired modern socially engaged Buddhist monastic movements.',
    linkedConceptIds: ['four-hermeneutic-problems', 'white-robe-lay-agency', 'sangha-voluntary-communism'],
    linkedSuiteIds: ['early-buddhist-praxis', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'The Buddha and His Dhamma, Introduction & Book V; "Buddha and the Future of His Religion" (1950)',
    recallAnchor: 'Problem #4: Not solitary arahantism, but disciplined social service (bahujanahitāya).',
  },
  {
    id: 'nibbana-as-ethical-mind',
    name: 'Nibbāna as Ethical Control of Passions in This Life',
    tier: 'Advanced',
    subfield: 'buddha-and-his-dhamma',
    definition:
      'In The Buddha and His Dhamma (Book II & Book III), Ambedkar interprets Nibbāna not as post-mortem metaphysical annihilation or escape from saṃsāra, but as the active mastery and extinction of greed, hatred, and delusion (lobha, dosa, moha) in lived human conduct.',
    intuitiveAnalogy:
      'Extinguishing a house-fire so the family can live safely inside the home—not burning down the house to reach an invisible realm elsewhere.',
    mechanism:
      'Drawing on the Buddha’s First Sermon and dialogues on the Noble Eightfold Path, Ambedkar presents Nibbāna as "happy, peaceful, righteous living" achieved when craving (taṇhā) and hostility no longer drive exploitation, thereby creating the internal precondition for a just society.',
    nuanceAndEdgeCases:
      'While early Nikāya passages also describe diṭṭhadhamma-nibbāna (nibbāna in this very life as the extinguishing of the three fires), traditional canons pair it with parinibbāna (no further rebirth); Ambedkar brackets parinibbāna’s cosmic dimension to keep ethical focus on worldly transformation.',
    argueAndTeachPlaybook:
      'Show that Ambedkar’s Nibbāna is genuinely anchored in Pāli "extinction of the three fires" (rāga-dosa-moha) while deliberately excising escape-from-rebirth metaphysics.',
    linkedConceptIds: ['social-dukkha-hermeneutic', 'dhamma-vs-religion', 'naturalized-karma-gokhale'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'early-buddhist-praxis'],
    primarySource: 'The Buddha and His Dhamma, Book II, Part IV & Book III, Part IV',
    recallAnchor: 'Nibbāna = extinguishing greed/hatred/delusion to live righteously now.',
  },

  // Subfield 5: dhamma-prajna-karuna-ethics (5)
  {
    id: 'religion-of-rules-vs-principles',
    name: 'Religion of Rules vs. Religion of Principles',
    tier: 'Basic',
    subfield: 'dhamma-prajna-karuna-ethics',
    definition:
      'Developed in Annihilation of Caste (§22) and Philosophy of Hinduism, this foundational distinction separates systems of mechanical ritual commands ("Rules" like Dharmaśāstra codes) from reflective ethical standards ("Principles" like Dhamma’s Liberty, Equality, and Fraternity).',
    intuitiveAnalogy:
      'A cookbook of rigid recipes that forbid adaptation (Rules) versus foundational nutritional science that empowers a cook to nourish people in any kitchen (Principles).',
    mechanism:
      'Rules dictate exact external acts (who may touch whom, what mantras to chant, what penalties to impose by caste) and destroy moral agency by demanding unthinking obedience; Principles articulate universal ideals (justice, compassion, reason) that require individual moral judgment and remain open to historical revision.',
    nuanceAndEdgeCases:
      'Ambedkar explicitly declares that Hinduism—bound by Śruti and Smṛti—is a "law" (a religion of rules), not a moral religion of principles, and therefore cannot be reformed by mere tinkering with individual verses.',
    argueAndTeachPlaybook:
      'Use this distinction to explain why Ambedkar rejected Gandhian gradualism: you cannot turn a rigid statutory code of caste rules into a religion of universal principles without abolishing its canonical foundation.',
    linkedConceptIds: ['dhamma-vs-religion', 'manusmriti-riddles-critique', 'saddhamma-criteria'],
    linkedSuiteIds: ['pre-buddhist-matrix'],
    primarySource: 'B. R. Ambedkar, Annihilation of Caste (1936), §§21–22; Philosophy of Hinduism (BAWS Vol. 3)',
    recallAnchor: 'Rules demand blind obedience (Smṛti); Principles awaken moral judgment (Dhamma).',
  },
  {
    id: 'secular-maitri-beyond-karuna',
    name: 'Maitrī Beyond Karuṇā: The Affective Engine of Fraternity',
    tier: 'Intermediate',
    subfield: 'dhamma-prajna-karuna-ethics',
    definition:
      'In Book III, Part IV of The Buddha and His Dhamma, Ambedkar carefully differentiates Karuṇā (compassion toward suffering beings) from Maitrī (universal fellow-feeling extending to all beings, including adversaries and equals), elevating Maitrī as the moral bedrock of democratic Fraternity.',
    intuitiveAnalogy:
      'Karuṇā is tending to a wounded traveler on the roadside; Maitrī is recognizing every person—wounded or healthy, friend or rival—as a co-citizen of one moral household.',
    mechanism:
      'Karuṇā alone risks sliding into hierarchical pity toward the weak; Maitrī (Pāli mettā) dissolves hierarchy altogether by cultivating active goodwill and horizontal solidarity across class and caste boundaries.',
    nuanceAndEdgeCases:
      'Ambedkar’s triad—Prajñā (understanding/intelligence), Karuṇā (compassion), and Maitrī (fellowship)—maps onto the constitutional triad of Liberty, Equality, and Fraternity while anchoring Fraternity in disciplined inner cultivation rather than mere legal contract.',
    argueAndTeachPlaybook:
      'This is a prime exam distinction: never collapse Ambedkar’s *Maitrī* into *Karuṇā*—Ambedkar explicitly argues *Maitrī* is wider than *Karuṇā* because it encompasses even enemies and non-suffering peers.',
    linkedConceptIds: ['prajna-karuna-maitri', 'constitutional-morality-fraternity', 'associated-living-endosmosis'],
    linkedSuiteIds: ['early-buddhist-praxis', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'The Buddha and His Dhamma, Book III, Part IV ("Karuṇā and Maitrī")',
    recallAnchor: 'Karuṇā = love for the suffering; Maitrī = fellowship with ALL beings (even enemies).',
  },
  {
    id: 'rejection-of-supernatural-adharma',
    name: 'Rejection of Supernaturalism, God & Soul as Adharma',
    tier: 'Intermediate',
    subfield: 'dhamma-prajna-karuna-ethics',
    definition:
      'In Book III, Part III ("What is Adhamma") and Book II, Ambedkar classifies belief in a creator God (Īśvara), an eternal soul (ātman), infallible scripture, priestly sacrifice, and miracles not merely as irrelevant metaphysics, but as Adharma—active obstacles to rational morality.',
    intuitiveAnalogy:
      'If a doctor leaves a patient dying while praying for miracles, superstition isn’t harmless fantasy—it is medical negligence.',
    mechanism:
      'Ambedkar follows the Buddha’s critique of Brahmā-theism (e.g., Tevijja Sutta) and Śruti-infallibility (Kālāma Sutta): outsourcing moral responsibility to an omnipotent creator or eternal soul breeds fatalism, priestcraft, and cruelty disguised as divine will.',
    nuanceAndEdgeCases:
      'Notice the sharp contrast with Western Protestantized "secularism": Ambedkar does NOT dismiss *morality* as subjective or relativistic when he removes God; he insists that *Dhamma is objective social righteousness* grounded in causal human interdependence.',
    argueAndTeachPlaybook:
      'Refute the charge that Ambedkar is a pure materialist atheist like Cārvāka: he rejects God and soul *for the sake of* a rigorous, compassionate, rational moral order (Saddhamma).',
    linkedConceptIds: ['dhamma-vs-religion', 'lakshmi-narasu-essence', 'prajna-karuna-maitri'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'neuroscience-secular-ai-now'],
    primarySource: 'The Buddha and His Dhamma, Book III, Parts II–III ("What is Not Dhamma" & "What is Adhamma")',
    recallAnchor: 'God, Ātman, Infallible Veda, Miracles = Adharma because they paralyze Prajñā.',
  },
  {
    id: 'associated-living-endosmosis',
    name: 'Associated Living & Social Endosmosis (Dewey Meets Dhamma)',
    tier: 'Advanced',
    subfield: 'dhamma-prajna-karuna-ethics',
    definition:
      'Synthesizing his Columbia mentor John Dewey’s Democracy and Education with Buddhist Maitrī and Saṅgha, Ambedkar defines democracy primarily as "a mode of associated living, of conjoint communicated experience" sustained by unobstructed social endosmosis.',
    intuitiveAnalogy:
      'A healthy cell membrane allows nutrients and signals to flow freely across tissues (endosmosis); caste builds impenetrable scar tissue that starves the social body of shared empathy.',
    mechanism:
      'Caste prevents inter-dining, inter-marriage, and shared civic space, blocking endosmosis and ensuring that one caste’s suffering never feels like another caste’s concern; Buddhist Saddhamma restores associated living by requiring the conscious dismantling of social barriers.',
    nuanceAndEdgeCases:
      'Scholars like Scott Stroud (2023) demonstrate how Ambedkar transformed Dewey’s American pragmatism by radicalizing its critique of closed groups through anti-caste struggle and Pāli Saṅgha egalitarianism.',
    argueAndTeachPlaybook:
      'Bridge Annihilation of Caste (§14) directly to The Buddha and His Dhamma (Book III): Dewey supplied "associated living/endosmosis," and the Buddha supplied its spiritual-ethical anchor in *Maitrī* and *Saddhamma*.',
    linkedConceptIds: ['secular-maitri-beyond-karuna', 'annihilation-of-caste', 'rodrigues-civic-emancipation'],
    linkedSuiteIds: ['analytic-buddhist-philosophy'],
    primarySource: 'B. R. Ambedkar, Annihilation of Caste (1936), §14; Scott R. Stroud, The Evolution of Pragmatism in India (2023)',
    recallAnchor: 'Dewey’s "associated living / endosmosis" + Buddha’s Maitrī = Navayāna democracy.',
  },
  {
    id: 'panchasila-civic-morality',
    name: 'Pañcaśīla as Everyday Civic & Rational Discipline',
    tier: 'Basic',
    subfield: 'dhamma-prajna-karuna-ethics',
    definition:
      'In both the 22 Vows (Vows 13–17) and The Buddha and His Dhamma (Book III), Ambedkar foregrounds the Five Precepts (Pañcaśīla—non-violence, non-stealing, sexual integrity, truthfulness, abstention from intoxicants) as the practical foundation of self-respect and egalitarian civic order.',
    intuitiveAnalogy:
      'The baseline traffic rules of a free society: without personal sobriety, honesty, and non-harm, political rights collapse into predation.',
    mechanism:
      'For historically marginalized communities subjected to alcohol dependency, economic exploitation, and humiliation, taking Pañcaśīla at Nagpur functioned as a collective ethical reconstruction of personal dignity and mutual trust.',
    nuanceAndEdgeCases:
      'Ambedkar treats Śīla (moral conduct) not as sufficient on its own (since morality without Prajñā can stagnate into conventional conformity), nor optional after enlightenment, but as inseparable from Prajñā and Karuṇā.',
    argueAndTeachPlaybook:
      'Highlight how Vows 13–17 embed classical Pāli Pañcaśīla right inside the 1956 Dalit manifesto—anchoring radical politics in disciplined everyday ethics.',
    linkedConceptIds: ['twenty-two-vows', 'prajna-karuna-maitri', 'buddha-vs-marx-means'],
    linkedSuiteIds: ['early-buddhist-praxis'],
    primarySource: 'The 22 Vows (Vows 13–17); The Buddha and His Dhamma, Book III, Part V ("The Five Precepts")',
    recallAnchor: 'Pañcaśīla in Vows 13–17: ethical self-respect as civic foundation.',
  },

  // Subfield 6: buddha-or-karl-marx (4)
  {
    id: 'sangha-voluntary-communism',
    name: 'Saṅgha Communism Without Violence',
    tier: 'Intermediate',
    subfield: 'buddha-or-karl-marx',
    definition:
      'In Buddha or Karl Marx (1956), Ambedkar argues that the Buddha anticipated Marx’s critique of private property by founding the Buddhist Saṅgha as a radical, propertyless community where monastics renounced personal wealth voluntarily—owning only eight simple requisites (aṭṭha parikkhāra).',
    intuitiveAnalogy:
      'Marx nationalizes factories at gunpoint and hopes power will later dissolve; the Buddha built a functioning, non-coercive egalitarian commons inside society through voluntary inner renunciation.',
    mechanism:
      'Ambedkar identifies the same root diagnosis in both thinkers: private property concentrates power, generates class-conflict and misery (dukkha), and must be curbed for human flourishing. Yet the Saṅgha achieved abolition of private possession among members through moral persuasion and rule-governed democratic consent (saṅghakamma), not bloodletting.',
    nuanceAndEdgeCases:
      'Ambedkar does not pretend every layperson becomes a propertyless monk; rather, the Saṅgha serves as a living moral horizon proving that egalitarian, non-possessive solidarity is humanly achievable without terror.',
    argueAndTeachPlaybook:
      'Use Ambedkar’s "eight requisites" (robes, bowl, needle, etc.) example from Buddha or Karl Marx to show how he concretely backed up his claim that the Buddha practiced non-violent communism.',
    linkedConceptIds: ['buddha-vs-marx-means', 'critique-of-proletarian-dictatorship', 'bhikkhu-as-social-servant'],
    linkedSuiteIds: ['councils-and-canonization', 'engaged-buddhism-ecophilosophy'],
    primarySource: 'B. R. Ambedkar, "Buddha or Karl Marx" (Nov 20, 1956 Kathmandu speech / BAWS Vol. 3)',
    recallAnchor: 'Saṅgha = eight requisites, zero private property, voluntary moral communism.',
  },
  {
    id: 'state-socialism-constitutionalism',
    name: 'Constitutional State Socialism (States and Minorities, 1947)',
    tier: 'Advanced',
    subfield: 'buddha-or-karl-marx',
    definition:
      'In States and Minorities (1947), Ambedkar proposed embedding "State Socialism" directly into the Fundamental Rights chapter of India’s Constitution—mandating state ownership of key industries, insurance, and collective agriculture so economic democracy is secured by constitutional law rather than violent revolution or fragile electoral whim.',
    intuitiveAnalogy:
      'Writing economic justice into the bedrock foundation of the house (the Constitution) rather than leaving it to seasonal parliamentary weather or revolutionary demolition.',
    mechanism:
      'Ambedkar reasoned that "one man, one vote" without "one man, one value" in economic and social life leaves workers coerced by landlords and industrialists—yet unlike Marxists, he insisted economic transformation must remain accountable to Parliamentary Democracy and Fundamental Rights.',
    nuanceAndEdgeCases:
      'Though the Constituent Assembly did not adopt Ambedkar’s State Socialism clause as a justiciable Fundamental Right (moving socialist ideals to non-justiciable Directive Principles), his 1947 blueprint reveals how his later Buddha or Karl Marx synthesis grew directly out of his constitutional economics.',
    argueAndTeachPlaybook:
      'Always pair States and Minorities (1947) with Buddha or Karl Marx (1956): together they define Ambedkar’s distinctive "Constitutional Buddhist Socialism."',
    linkedConceptIds: ['buddha-vs-marx-means', 'constitutional-morality-fraternity', 'critique-of-proletarian-dictatorship'],
    linkedSuiteIds: ['engaged-buddhism-ecophilosophy'],
    primarySource: 'B. R. Ambedkar, States and Minorities (1947), Memorandum on Fundamental Rights, Article II, Section II',
    recallAnchor: '1947 States and Minorities: State Socialism inside Fundamental Rights = democratic anti-exploitation.',
  },
  {
    id: 'critique-of-proletarian-dictatorship',
    name: 'Critique of Violent Revolution & Dictatorship of the Proletariat',
    tier: 'Intermediate',
    subfield: 'buddha-or-karl-marx',
    definition:
      'While endorsing Marx’s diagnostic aim of ending exploitation, Ambedkar decisively rejects Marxist means in Buddha or Karl Marx—arguing that violent seizure of power and the "dictatorship of the proletariat" destroy liberty, institutionalize permanent tyranny, and fail to transform human greed.',
    intuitiveAnalogy:
      'Using poison to cure a fever: violence only teaches society that whoever holds the gun rules, whereas the "dictatorship" never voluntarily "withers away."',
    mechanism:
      'Ambedkar invokes history (Soviet totalitarianism) and Buddhist psychology: coercion secures external compliance only as long as the policeman stands watch, whereas the Buddha’s method of moral conversion (dhamma-vijaya) transforms consciousness so people uphold justice even when unpoliced.',
    nuanceAndEdgeCases:
      'Ambedkar also critiques Marx’s exclusive reduction of human life to economic determinism ("man does not live by bread alone"): humans need both economic security AND spiritual/moral dignity, culture, and non-violent fraternity.',
    argueAndTeachPlaybook:
      'Present Ambedkar’s exact balance sheet: he agrees with Marx on the *problem* (exploitation, private-property concentration) and largely on the *goal* (classless equality), while rejecting the *method* (violence + dictatorship) in favor of the Buddha + Constitutionalism.',
    linkedConceptIds: ['buddha-vs-marx-means', 'sangha-voluntary-communism', 'state-socialism-constitutionalism'],
    linkedSuiteIds: ['engaged-buddhism-ecophilosophy'],
    primarySource: 'B. R. Ambedkar, "Buddha or Karl Marx" (1956), BAWS Vol. 3',
    recallAnchor: 'Force stops where the policeman leaves; Dhamma endures inside conscience.',
  },
  {
    id: 'constitutional-morality-fraternity',
    name: 'Constitutional Morality, Maitrī & the Grammar of Anarchy',
    tier: 'Basic',
    subfield: 'buddha-or-karl-marx',
    definition:
      'In his landmark Constituent Assembly speeches (Nov 4, 1948 & Nov 25, 1949) and 1954 radio address, Ambedkar argued that political democracy cannot survive in a caste-ridden society without "Constitutional Morality," rejection of political bhakti (hero-worship), and Fraternity rooted in the Buddha’s Maitrī.',
    intuitiveAnalogy:
      'A gleaming constitutional engine installed on a fractured caste chassis: unless Fraternity (Maitrī) and Constitutional Morality repair the social frame, the first major political shock will shatter the democracy.',
    mechanism:
      'Citing George Grote, Ambedkar warns that Constitutional Morality is "not a natural sentiment" and must be cultivated through peaceful agitation rather than "the grammar of anarchy" (unconstitutional satyagraha/violence once democratic remedies exist); on Nov 25, 1949 he famously warned of entering "a life of contradictions" (political equality vs. social/economic inequality).',
    nuanceAndEdgeCases:
      'In his Oct 3, 1954 All India Radio broadcast ("My Personal Philosophy"), Ambedkar explicitly stated that his political philosophy of Liberty, Equality, and Fraternity came "not from the French Revolution," but from "my Master, the Buddha."',
    argueAndTeachPlaybook:
      'Connect the three dates seamlessly: Nov 4, 1948 (Constitutional Morality) → Nov 25, 1949 (Life of Contradictions / Grammar of Anarchy) → Oct 3, 1954 (Buddha as source of Liberty, Equality, Fraternity).',
    linkedConceptIds: ['secular-maitri-beyond-karuna', 'prabuddha-bharat-vision', 'state-socialism-constitutionalism'],
    linkedSuiteIds: ['engaged-buddhism-ecophilosophy'],
    primarySource: 'Constituent Assembly Debates (Nov 4, 1948; Nov 25, 1949); AIR Speech "My Personal Philosophy" (Oct 3, 1954)',
    recallAnchor: 'Nov 1948 Constitutional Morality + Nov 1949 Contradictions + Oct 1954 Buddha → L/E/F.',
  },

  // Subfield 7: contemporary-navayana-debate (5)
  {
    id: 'naturalized-karma-gokhale',
    name: 'Pradeep Gokhale on Ambedkar’s Naturalized Karma & Dhamma',
    tier: 'Expert',
    subfield: 'contemporary-navayana-debate',
    definition:
      'Contemporary Indian philosopher Pradeep P. Gokhale interprets Ambedkar’s Navayāna as a coherent "naturalistic and socio-moral" reconstruction of Buddhism that systematically de-mythologizes kamma, rebirth, and nibbāna so they function within an empirical, egalitarian worldview.',
    intuitiveAnalogy:
      'Translating ancient geocentric astronomy into modern astrophysics while preserving the actual navigational principles that guide ships across the sea.',
    mechanism:
      'Gokhale argues that Ambedkar preserves the core Buddhist insights—impermanence (anicca), non-self (anattā), dependent moral causation (kamma), and universal compassion (karuṇā/maitrī)—while dropping "extra-empirical" posits (other-world realms, transmigration across births) that lack scientific justification and historically served Brahmanical caste apologetics.',
    nuanceAndEdgeCases:
      'Gokhale notes a philosophical tension in Ambedkar’s own text: while Ambedkar reduces rebirth to physical element recombination in Book IV, he occasionally retains moral-habit transmission across generations—inviting constructive analytic elaboration today.',
    argueAndTeachPlaybook:
      'Use Gokhale’s distinction between *classical super-empirical Buddhism* and *naturalized socio-moral Navayāna* when teaching graduate seminars on modern Buddhist hermeneutics.',
    linkedConceptIds: ['demystified-karma-rebirth', 'nibbana-as-ethical-mind', 'traditionalist-critique-vs-navayana'],
    linkedSuiteIds: ['analytic-buddhist-philosophy', 'neuroscience-secular-ai-now'],
    primarySource: 'Pradeep P. Gokhale, "Universal Consequentialism: A Note on B. R. Ambedkar’s Reconstruction of Buddhism" (2008) & The Buddha and His Dhamma Studies',
    recallAnchor: 'Gokhale: Navayāna = naturalized, non-super-empirical, socio-moral Buddhism.',
  },
  {
    id: 'navayana-visual-iconography',
    name: 'Gary Tartakov & Navayāna Visual–Architectural Iconography',
    tier: 'Intermediate',
    subfield: 'contemporary-navayana-debate',
    definition:
      'Art historian Gary Michael Tartakov documented how Dalit-Buddhist communities forged a distinctive modern visual language—Deekshabhoomi’s dome, white-clad congregations, the Ashokan Sarnath capital, blue Ambedkarite flags, and paired portraits of the Buddha and suit-and-tie Ambedkar holding the Constitution.',
    intuitiveAnalogy:
      'Just as medieval Mahāyāna and Tibetan Tantra developed new visual grammars for new philosophical emphases, Navayāna speaks philosophically through concrete, stupa-shaped civic architecture and modern portraiture.',
    mechanism:
      'Instead of monastic gold-leaf relic shrines, Navayāna vihāras across Maharashtra and North India integrate public library/study halls, community wedding spaces (substituting Buddhist rites for Brahmanical priests), Ashokan pillars, and statues of Ambedkar pointing forward alongside Sarnath Buddha images.',
    nuanceAndEdgeCases:
      'Tartakov helped popularize the study of "Navayāna" in Western art-historical and religious studies scholarship, showing how visual culture materializes Ambedkar’s synthesis of ancient Buddhist rationalism and modern constitutional citizenship.',
    argueAndTeachPlaybook:
      'Explain why pairing the Buddha (in robe) with Ambedkar (in three-piece blue suit with the Constitution) is NOT "deifying Ambedkar," as critics charge, but visually linking *ethical Dhamma* to *constitutional liberation*.',
    linkedConceptIds: ['white-robe-lay-agency', 'nagpur-deekshabhoomi-1956', 'navayana-fourth-vehicle'],
    linkedSuiteIds: ['buddhist-modernism-reform'],
    primarySource: 'Gary Michael Tartakov, "B. R. Ambedkar and the Navayana Diksha" (1990) & Dalit Art and Visual Imagery (2012)',
    recallAnchor: 'Tartakov: Deekshabhoomi + Buddha/Constitution iconography = materialized Navayāna.',
  },
  {
    id: 'rodrigues-civic-emancipation',
    name: 'Valerian Rodrigues on Navayāna as Radical Civic Hermeneutic',
    tier: 'Advanced',
    subfield: 'contemporary-navayana-debate',
    definition:
      'Political theorist Valerian Rodrigues argues that Ambedkar’s Buddhism is neither a private spiritual consolation nor a tactical electoral ploy, but a rigorous "civic religion" and emancipatory hermeneutic capable of grounding modern democratic reason, rights, and non-violent social revolution.',
    intuitiveAnalogy:
      'Where secular liberalism provides legal machinery without affective solidarity, and traditional religion provides solidarity without equality, Rodrigues sees Ambedkar’s Navayāna uniting rational rights with deep civic fraternity.',
    mechanism:
      'Rodrigues traces how Ambedkar uses Buddhism as a "critical-normative horizon" to evaluate all traditions—rejecting both Western possessive individualism and Marxist violence—while making *reason* (prajñā) and *compassionate solidarity* (maitrī/karuṇā) public democratic virtues.',
    nuanceAndEdgeCases:
      'Rodrigues emphasizes alongside Eleanor Zelliot and Gail Omvedt that Ambedkar’s turn to Buddhism reshaped Dalit subjectivity from fatalistic victimhood into historical agency ("We are the inheritors of India’s greatest rationalist revolution").',
    argueAndTeachPlaybook:
      'Cite Rodrigues when countering cynical political-science readings of Nagpur 1956: conversion gave Dalits a comprehensive moral ontology for citizenship, not merely a vote-bank identity.',
    linkedConceptIds: ['associated-living-endosmosis', 'constitutional-morality-fraternity', 'traditionalist-critique-vs-navayana'],
    linkedSuiteIds: ['engaged-buddhism-ecophilosophy'],
    primarySource: 'Valerian Rodrigues (ed.), The Essential Writings of B. R. Ambedkar (2002); "Buddhism, Marxism and the Conception of Emancipation in Ambedkar"',
    recallAnchor: 'Rodrigues: Navayāna = emancipatory civic hermeneutic uniting Prajñā with democratic rights.',
  },
  {
    id: 'traditionalist-critique-vs-navayana',
    name: 'Orthodox Theravāda Critiques vs. Navayāna Defense',
    tier: 'Expert',
    subfield: 'contemporary-navayana-debate',
    definition:
      'Immediately after the 1957 publication of The Buddha and His Dhamma, conservative reviewers in The Maha Bodhi and Light of the Dhamma (including Sri Lankan and Indian traditionalists, alongside debates in Janata/Prabuddha Bhārata circles) charged Ambedkar with inventing "Ambedkarism" rather than Buddhism—while defenders such as Bhante Sangharakshita (TBMSG) and modern scholars countered that Navayāna is a legitimate Yāna.',
    intuitiveAnalogy:
      'Just as early Śrāvakayāna conservatives initially dismissed Mahāyāna sūtras as non-Buddhavacana before Mahāyāna became a major historical vehicle, traditionalists branded Navayāna "Neo-Buddhism" rather than recognizing a fourth Yāna.',
    mechanism:
      'Traditionalists targeted four points: (1) replacing the Four Sights with the Rohiṇī dispute, (2) socializing the Four Noble Truths, (3) rejecting literal rebirth across lifetimes, and (4) demoting solitary monastic nibbāna. Defenders counter that Buddhism has always adapted hermeneutically to new historical crises (via upāya and Kālāma inquiry) and that Ambedkar restored the Buddha’s anti-caste radicalism long domesticated by Asian hierarchies.',
    nuanceAndEdgeCases:
      'Note the nuanced stance of Sangharakshita (founder of Friends of the Western Buddhist Order / Triratna Bauddha Mahāsangha Sangha, active in Nagpur/Pune): while differing on rebirth metaphysics, Sangharakshita famously defended Ambedkar’s "Great Conversion" as spiritually authentic and criticized high-caste Indian/Western dismissiveness toward Dalit Buddhists.',
    argueAndTeachPlaybook:
      'Train learners to avoid the derogatory term "Neo-Buddhism" (often used to imply inauthenticity) and evaluate *Navayāna* rigorously against historical precedents of Buddhist hermeneutic innovation (like Mahāyāna, Chan, or Kyoto School).',
    linkedConceptIds: ['navayana-fourth-vehicle', 'four-hermeneutic-problems', 'demystified-karma-rebirth'],
    linkedSuiteIds: ['early-sectarianism', 'prajnaparamita-mahayana', 'buddhist-modernism-reform'],
    primarySource: 'Maha Bodhi Journal reviews (1958–1959); Sangharakshita, Ambedkar and Buddhism (1986); Eleanor Zelliot, From Untouchable to Dalit (1992)',
    recallAnchor: '"Neo-Buddhism" (pejorative) vs. Navayāna (4th Yāna): hermeneutic adaptation like Mahāyāna before it.',
  },
  {
    id: 'rathore-textual-genealogy',
    name: 'Aakash Singh Rathore’s Textual Genealogy & Constitutional Maitrī',
    tier: 'Expert',
    subfield: 'contemporary-navayana-debate',
    definition:
      'Contemporary scholar Aakash Singh Rathore (with Ajay Verma, 2011 Critical Edition of The Buddha and His Dhamma, and Ambedkar’s Preamble, 2020) mapped the exact textual sources behind Ambedkar’s magnum opus and demonstrated how Ambedkar wove Buddhist Maitrī into the Indian Constitution’s concept of Fraternity.',
    intuitiveAnalogy:
      'Running a forensic footnote audit on a masterpiece previously thought to have no footnotes—revealing the exact Pāli Nikāya, Ashvaghosha, Paul Carus, and Kosambi passages Ambedkar synthesized.',
    mechanism:
      'Rathore and Verma traced paragraph-by-paragraph borrowings and deliberate alterations in The Buddha and His Dhamma (including his use of Paul Carus’s The Gospel of Buddha, F. L. Woodward, E. J. Thomas, Kosambi, and primary Pāli suttas), proving Ambedkar’s revisions were surgical and source-aware rather than ignorant; in Ambedkar’s Preamble, Rathore argues Fraternity is the constitutional translation of Buddhist Maitrī.',
    nuanceAndEdgeCases:
      'Knowing Ambedkar’s source-grid eliminates lazy dismissals: when Ambedkar altered a sentence from Paul Carus or the Mahāparinibbāna Sutta, we can inspect the exact delta and recover his precise philosophical motive.',
    argueAndTeachPlaybook:
      'Cite Rathore & Verma (2011) whenever someone claims Ambedkar "didn’t know primary Pāli sources"—they proved he systematically edited from canonical translations, Kosambi, and Carus with consistent hermeneutic rules.',
    linkedConceptIds: ['four-hermeneutic-problems', 'constitutional-morality-fraternity', 'kosambi-social-buddhism'],
    linkedSuiteIds: ['buddhavacana-nikayas', 'councils-and-canonization'],
    primarySource: 'Aakash Singh Rathore & Ajay Verma (eds.), The Buddha and His Dhamma: A Critical Edition (OUP, 2011); Aakash Singh Rathore, Ambedkar’s Preamble (2020)',
    recallAnchor: 'Rathore & Verma (2011): Forensic footnote map of TBHD + Preamble Fraternity = Maitrī.',
  },
];
